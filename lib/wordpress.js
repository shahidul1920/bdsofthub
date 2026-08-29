const WORDPRESS_API_URL =
  process.env.NEXT_PUBLIC_WORDPRESS_API_URL ||
  "http://localhost/bdsoftHub/graphql";

/**
 * Execute a GraphQL query against the WordPress WPGraphQL endpoint
 */
export async function fetchAPI(query, { variables } = {}) {
  const headers = { "Content-Type": "application/json" };

  try {
    const res = await fetch(WORDPRESS_API_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({
        query,
        variables,
      }),
      cache: "no-store",
    });

    const json = await res.json();
    if (json.errors) {
      console.error("WPGraphQL Errors:", JSON.stringify(json.errors, null, 2));
    }
    return json.data;
  } catch (error) {
    console.warn("Could not fetch from WPGraphQL:", error.message);
    return null;
  }
}

/**
 * Fetch posts in the 'Services' category with ACF fields
 */
export async function getServicesFromWP() {
  const data = await fetchAPI(
    `
    query GetServices {
      posts(first: 20) {
        nodes {
          id
          databaseId
          title
          slug
          categories {
            nodes {
              name
              slug
            }
          }
          serviceInfo {
            serviceSubTitle
            info
            list
          }
        }
      }
    }
  `
  );

  if (!data?.posts?.nodes || data.posts.nodes.length === 0) {
    return null;
  }

  // Filter posts that belong to 'Services' category or have serviceInfo
  const servicePosts = data.posts.nodes.filter((post) => {
    const categories = post.categories?.nodes || [];
    const isServiceCat = categories.some(
      (cat) => cat.name.toLowerCase() === "services" || cat.slug.toLowerCase() === "services"
    );
    const hasServiceInfo = Boolean(post.serviceInfo && (post.serviceInfo.serviceSubTitle || post.serviceInfo.info || post.serviceInfo.list));
    return isServiceCat || hasServiceInfo;
  });

  if (servicePosts.length === 0) {
    return null;
  }

  return servicePosts.map((post) => {
    const acf = post.serviceInfo || {};
    
    // Parse list string (newline or comma separated) into an array
    const rawList = acf.list || "";
    const featuresList = rawList
      ? rawList
          .split(/\r?\n/)
          .map((item) => item.replace(/^,|,$/g, "").trim())
          .filter(Boolean)
      : [];

    return {
      id: post.slug || String(post.databaseId),
      title: post.title,
      category: acf.serviceSubTitle || "China Sourcing Solution",
      badge: acf.serviceSubTitle || "Service",
      shortDescription: acf.info || "",
      overview: acf.info || "",
      features: featuresList,
      technicalHighlights: [],
      specs: {},
      isWpData: true,
    };
  });
}
