import { useState } from "react";
import axios from "axios";
const FetchApi = () => {
  const [news, setNews] = useState([]);
  const fetchNews = async () => {
    axios
      .get("http://localhost:4000/api/news?country=pk&category=general")

      .then((response) => {
        setNews(response.data.articles);
      });
  };
  return (
    <div>
      <button
        onClick={fetchNews}
        className="block mx-auto mt-2 border-2 py-2 px-4 sm:py-3 sm:px-6 font-bold text-black bg-amber-400 cursor-pointer hover:bg-amber-200 text-sm sm:text-base md:text-lg rounded-lg"
      >
        FetchNews
      </button>
      {news.map((articles, index) => (
        <div key={index} className="m-5 p-5 border-2">
          <h2 className="font-bold text-xl">{articles.title}</h2>
        </div>
      ))}
    </div>
  );
};

export default FetchApi;
