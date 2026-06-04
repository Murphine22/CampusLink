export function StructuredData() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://campuslink.ng/#organization',
        name: 'CampusLink',
        url: 'https://campuslink.ng',
        logo: {
          '@type': 'ImageObject',
          '@id': 'https://campuslink.ng/#logo',
          url: 'https://ik.imagekit.io/7ycjzz1lf/campusLink%20logoo.jpg',
          width: 200,
          height: 200,
          caption: 'CampusLink Logo',
        },
        description: 'The all-in-one platform for Nigerian campus students',
        sameAs: [
          'https://twitter.com/campuslink',
          'https://facebook.com/campuslink',
          'https://instagram.com/campuslink',
          'https://linkedin.com/company/campuslink',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Customer Support',
          email: 'support@campuslink.ng',
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://campuslink.ng/#website',
        url: 'https://campuslink.ng',
        name: 'CampusLink',
        description: 'Your Campus, Connected - The all-in-one platform for Nigerian campus students',
        publisher: {
          '@id': 'https://campuslink.ng/#organization',
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://campuslink.ng/?s={search_term_string}',
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'WebPage',
        '@id': 'https://campuslink.ng/#webpage',
        url: 'https://campuslink.ng',
        name: 'CampusLink - Your Campus, Connected',
        description: 'Join 10,000+ Nigerian students building a connected campus community',
        isPartOf: {
          '@id': 'https://campuslink.ng/#website',
        },
        inLanguage: 'en-NG',
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: 'https://ik.imagekit.io/7ycjzz1lf/onboarding-hero.jpg',
          width: 1200,
          height: 630,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
