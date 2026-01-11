import { StructureBuilder } from 'sanity/structure';

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      // Settings Section - Singleton (only one can exist)
      S.listItem()
        .title('⚙️ Site Settings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Site Settings')
        ),
      
      // Main Content Section - Singleton (only one can exist)
      S.divider(),
      S.listItem()
        .title('🏠 Homepage')
        .child(
          S.document()
            .schemaType('homepage')
            .documentId('homepage')
            .title('Edit Homepage')
        ),
      
      // Content Pages Section
      S.divider(),
      S.listItem()
        .title('📄 Content Pages')
        .child(
          S.list()
            .title('Content Pages')
            .items([
              S.listItem()
                .title('About Page')
                .child(
                  S.documentList()
                    .title('About Page Content')
                    .filter('_type == "pageContent" && page == "about"')
                    .defaultOrdering([{ field: '_createdAt', direction: 'desc' }])
                ),
              S.listItem()
                .title('Contact Page')
                .child(
                  S.documentList()
                    .title('Contact Page Content')
                    .filter('_type == "pageContent" && page == "contact"')
                    .defaultOrdering([{ field: '_createdAt', direction: 'desc' }])
                ),
              S.listItem()
                .title('Sermons Page')
                .child(
                  S.documentList()
                    .title('Sermons Page Content')
                    .filter('_type == "pageContent" && page == "sermons"')
                    .defaultOrdering([{ field: '_createdAt', direction: 'desc' }])
                ),
              S.listItem()
                .title('Ministries Page')
                .child(
                  S.documentList()
                    .title('Ministries Page Content')
                    .filter('_type == "pageContent" && page == "ministries"')
                    .defaultOrdering([{ field: '_createdAt', direction: 'desc' }])
                ),
              S.listItem()
                .title('Give Page')
                .child(
                  S.documentList()
                    .title('Give Page Content')
                    .filter('_type == "pageContent" && page == "give"')
                    .defaultOrdering([{ field: '_createdAt', direction: 'desc' }])
                ),
              S.listItem()
                .title('Blog Page')
                .child(
                  S.documentList()
                    .title('Blog Page Content')
                    .filter('_type == "pageContent" && page == "blog"')
                    .defaultOrdering([{ field: '_createdAt', direction: 'desc' }])
                ),
            ])
        ),
      
      // Blog & Content Section
      S.divider(),
      S.listItem()
        .title('✍️ Blog Posts')
        .child(S.documentTypeList('blogPost').title('Blog Posts')),
      
      S.listItem()
        .title('📅 Events')
        .child(S.documentTypeList('event').title('Events')),
      
      S.listItem()
        .title('📢 Announcements')
        .child(S.documentTypeList('announcement').title('Announcements')),
      
      S.listItem()
        .title('📖 Sermons')
        .child(S.documentTypeList('sermon').title('Sermons')),
      
      S.listItem()
        .title('🙏 Ministries')
        .child(S.documentTypeList('ministry').title('Ministries')),
    ]);
