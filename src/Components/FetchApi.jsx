import { useState } from "react";
import axios from "axios";
const FetchApi = () => {
  const [news, setNews] = useState([]);
  const fetchNews = async () => {
    axios
      .get(
        "https://gnews.io/api/v4/top-headlines?country=pk&category=general&apikey=8fa08ab21591dca267c7c57e031e2b54"
      )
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
