const WORDPRESS_API_URL = "http://localhost/bdsoftHub/graphql";

async function testWP() {
  const query = `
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
  `;

  try {
    const res = await fetch(WORDPRESS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });

    const json = await res.json();
    console.log("GraphQL Response:", JSON.stringify(json, null, 2));
  } catch (err) {
    console.error("Fetch Error:", err.message);
  }
}

testWP();
