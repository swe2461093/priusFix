// Hash-д суурилсан router: "#/parts?cat=brakes" -> path="/parts", query={cat:"brakes"}
export function parseHash() {
  const hash = window.location.hash || "#/home";
  const [path, queryString = ""] = hash.split("?");
  const query = Object.fromEntries(new URLSearchParams(queryString));
  return { path, query };
}

export function initRouter(routes) {
  function renderRoute() {
    const { path, query } = parseHash();
    const page = routes[path];

    if (page) {
      page(query);
    } else {
      const notFound = routes["#/404"];
      if (notFound) {
        notFound(query);
      }
    }
    // Хуудас солигдох бүрд дээд хэсэг рүү гүйлгэнэ.
    window.scrollTo(0, 0);
  }

  // Хуудас анх ачаалагдахад renderRoute() ажиллана.
  window.addEventListener("load", renderRoute);

  // URL-ийн # хэсэг өөрчлөгдөх бүрд renderRoute() дахин ажиллана.
  window.addEventListener("hashchange", renderRoute);
}
