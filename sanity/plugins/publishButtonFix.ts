import { definePlugin } from 'sanity';
import React from 'react';
import { FloatingPublishButton } from '../components/FloatingPublishButton';

// Plugin to add a prominent floating publish button in the top right
export const publishButtonFixPlugin = definePlugin({
  name: 'publish-button-fix',
  studio: {
    components: {
      layout: (props: any) => {
        const { renderDefault } = props;
        
        return React.createElement(React.Fragment, null,
          renderDefault(props),
          React.createElement(FloatingPublishButton)
        );
      },
    },
  },
});
