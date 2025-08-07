const apiKey = "bdbd5f639b98448e842d834914e84078"; // Replace with your own API key

const blogContainer = document.getElementById("blog-container");
const searchButton = document.getElementById("search-button");
const searchInput = document.getElementById("search-input");

async function fetchNews(query = "apple") {
  try {
    const apiUrl = `https://newsapi.org/v2/everything?q=${query}&pageSize=10&apiKey=${apiKey}`;
    const response = await fetch(apiUrl);
    const data = await response.json();
    displayBlogs(data.articles);
  } catch (error) {
    console.log("Error fetching news:", error);
  }
}

function displayBlogs(articles) {
  blogContainer.innerHTML = ""; // this is to display browser

  articles.forEach((article) => {
    const blogCard = document.createElement("div");
    blogCard.classList.add("blog-card");

    const img = document.createElement("img");
    img.src = article.urlToImage || "https://via.placeholder.com/300x200";
    img.alt = article.title;

    const title = document.createElement("h2");
    title.textContent = article.title || "No Title";

    const description = document.createElement("p");
    description.textContent = article.description || "No Description";

    blogCard.appendChild(img);
    blogCard.appendChild(title);
    blogCard.appendChild(description);
    blogContainer.appendChild(blogCard);
  });
}

// Fetch default news on load
fetchNews();

// Search functionality
searchButton.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query !== "") {
    fetchNews(query);
  }
});

/*<span class="http-url">
  https://newsapi.org/v2/everything?<strong>q=apple</strong>&amp;
  <strong>from=2025-08-04</strong>&amp;<strong>to=2025-08-04</strong>&amp;
  <strong>sortBy=popularity</strong>&amp;apiKey=bdbd5f639b98448e842d834914e84078
</span>;*/
/*1.first creating the try catch block for error handling cant handle try block by some issue .shows error message in catch
2.get the api key and stored on variable
3.after that in try bloack using api uri ahd key is variable of api
4.in try block we formate to json object
5.create displayblog and pass a param as articles
create for each function for create a div element ,img ,title and descryption these are componenets  in h2 tag
and image src*/
