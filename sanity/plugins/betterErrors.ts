import { definePlugin } from 'sanity';
import type { DocumentActionComponent } from 'sanity';

export const betterErrorsPlugin = definePlugin({
  name: 'better-errors',
  document: {
    actions: (prev, context) => {
      return prev.map((originalAction) => {
        // Only modify the publish action
        if (originalAction.action === 'publish') {
          // Create a wrapper function
          const wrappedAction: DocumentActionComponent = (props) => {
            // Call the original action to get its result
            const originalResult = originalAction(props);
            
            // If original action returns null/disabled, return as-is
            if (!originalResult) {
              return originalResult;
            }
            
            // Wrap the onHandle function to add error handling
            return {
              ...originalResult,
              onHandle: async () => {
                const { draft, type } = props;
                
                try {
                  // Get schema for validation
                  const schema = context.schema.get(type);
                  const missingFields: string[] = [];
                  
                  if (schema && 'fields' in schema && Array.isArray(schema.fields)) {
                    // Function to check nested object fields recursively
                    const checkRequiredFields = (fields: any[], data: any): void => {
                      fields.forEach((field: any) => {
                        const fieldValue = data?.[field.name];
                        
                        // Check if field has validation
                        try {
                          // For slug fields, special handling
                          if (field.name === 'slug') {
                            const slugValidation = field.validation?.({ 
                              current: data,
                              parent: {},
                              document: draft,
                            });
                            if (slugValidation?.required && !fieldValue?.current) {
                              missingFields.push('Slug (Click "Generate" after entering a title)');
                            }
                          } else {
                            // Check validation for other fields
                            const validationRule = field.validation?.({ 
                              current: data,
                              parent: {},
                              document: draft,
                            });
                            
                            if (validationRule?.required) {
                              // Check if field is empty
                              if (fieldValue === undefined || fieldValue === null || fieldValue === '' || 
                                  (Array.isArray(fieldValue) && fieldValue.length === 0) ||
                                  (typeof fieldValue === 'object' && !Array.isArray(fieldValue) && Object.keys(fieldValue || {}).length === 0)) {
                                missingFields.push(field.title || field.name);
                              }
                            }
                          }
                          
                          // For nested objects, recurse
                          if (field.type && 'jsonType' in field.type && field.type.jsonType === 'object' && 'fields' in field.type && Array.isArray(field.type.fields)) {
                            checkRequiredFields(field.type.fields, fieldValue || {});
                          }
                        } catch (e) {
                          // Skip validation errors for individual fields
                        }
                      });
                    };
                    
                    checkRequiredFields(schema.fields, draft || {});
                  }
                  
                  // If there are missing required fields, show error before attempting to publish
                  if (missingFields.length > 0) {
                    const fieldList = missingFields.join('\n• ');
                    const errorMessage = `❌ Cannot Publish: Missing Required Fields\n\nPlease fill in the following required fields:\n\n• ${fieldList}\n\nAfter filling in all required fields, try publishing again.`;
                    
                    alert(errorMessage);
                    return; // Stop execution, don't attempt to publish
                  }
                  
                  // Attempt the original publish action
                  if (originalResult.onHandle) {
                    try {
                      await originalResult.onHandle();
                    } catch (error: any) {
                      // Log error to console for debugging
                      console.error('Publish error:', error);
                      
                      // Handle publish errors with helpful messages
                      let errorMessage = '❌ Unable to Publish\n\n';
                      
                      const statusCode = error.statusCode || error.response?.status || error.status;
                      const errorMsg = error.message || error.error?.message || error.error || String(error);
                      
                      if (statusCode === 403 || errorMsg.includes('permission') || errorMsg.includes('forbidden') || errorMsg.includes('403') || errorMsg.includes('not authorized')) {
                        errorMessage += 'Permission Denied\n\n';
                        errorMessage += 'You do not have permission to publish documents.\n\n';
                        errorMessage += 'To fix this:\n';
                        errorMessage += '1. Go to https://www.sanity.io/manage\n';
                        errorMessage += '2. Select your project (lyyoqhwx)\n';
                        errorMessage += '3. Go to "Members" or "Access"\n';
                        errorMessage += '4. Ensure your user account has "Editor" or "Administrator" role\n';
                        errorMessage += '5. Contact a project administrator if you need help\n\n';
                        errorMessage += 'Note: API token permissions (Developer role) do not grant publish rights. You need the correct user account role.';
                      } else if (statusCode === 401 || errorMsg.includes('unauthorized') || errorMsg.includes('authentication') || errorMsg.includes('401')) {
                        errorMessage += 'Authentication Failed\n\n';
                        errorMessage += 'Please try logging out and logging back into the Studio.';
                      } else if (errorMsg.includes('validation') || errorMsg.includes('required')) {
                        errorMessage += 'Validation Error\n\n';
                        errorMessage += errorMsg || 'Please check that all required fields are filled in correctly.';
                      } else if (errorMsg && errorMsg !== '[object Object]' && !errorMsg.includes('Error:')) {
                        errorMessage += errorMsg;
                      } else {
                        errorMessage += 'An unexpected error occurred.\n\n';
                        errorMessage += 'Error details logged to console (Press F12 to view).\n\n';
                        errorMessage += 'Common causes:\n';
                        errorMessage += '• Missing required fields\n';
                        errorMessage += '• Insufficient permissions\n';
                        errorMessage += '• Network connectivity issues';
                      }
                      
                      // Show alert with detailed error message
                      alert(errorMessage);
                      
                      // Re-throw to prevent further execution
                      throw error;
                    }
                  }
                } catch (error: any) {
                  // Final catch-all for any unexpected errors
                  if (error.message && !error.message.includes('Permission') && !error.message.includes('Authentication')) {
                    let errorMessage = '❌ Publishing Failed\n\n';
                    
                    const errorMsg = error.message || String(error);
                    if (errorMsg.includes('permission') || errorMsg.includes('forbidden') || errorMsg.includes('403')) {
                      errorMessage += 'Permission Denied\n\n';
                      errorMessage += 'You do not have permission to publish documents.\n\n';
                      errorMessage += 'To fix this:\n';
                      errorMessage += '1. Go to https://www.sanity.io/manage\n';
                      errorMessage += '2. Select your project (lyyoqhwx)\n';
                      errorMessage += '3. Go to "Members" or "Access"\n';
                      errorMessage += '4. Ensure your user account has "Editor" or "Administrator" role\n';
                      errorMessage += '5. Contact a project administrator if needed';
                    } else {
                      errorMessage += errorMsg && errorMsg !== '[object Object]' ? errorMsg : 'An unexpected error occurred. Please check the browser console (F12) for details.';
                    }
                    
                    alert(errorMessage);
                  }
                }
              },
            };
          };
          
          return wrappedAction;
        }
        
        // Return original action if not publish
        return originalAction;
      });
    },
  },
});
