import React, { useContext, useEffect, useState } from 'react'
import { ThemeContext } from './ThemeContext';
import './style.css'
import { MdDarkMode } from "react-icons/md";
import { MdLightMode } from "react-icons/md";
import { FaFaceSadTear } from "react-icons/fa6";
function Youtube() {
    const [video,setVideo] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(false);
    const [search,setSearch] = useState("");
    const {isDark,setIsDark} = useContext(ThemeContext);
    const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
    const toggleTheme =()=>{
      setIsDark(!isDark);
    }
    useEffect(()=>{
            async function fetchVideos() {
                try {
                    const data = await fetch(
                      `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=UCYFQ33UIPERYx8-ZHucZbDA&part=snippet,id&maxResults=100`,
                    );
                    if (!data.ok) {
                        throw new Error(`YouTube API responded with status ${data.status}`);
                    }
                    const response = await data.json();
                    setVideo(response.items);
                } catch (error) {
                    console.log("failed to fetch the videos",error);
                    setError(true);
                } finally {
                    setLoading(false);
                }
            }
            fetchVideos();
    },[]);
    if(loading){
       return <p>loading....</p>
    }
    if(error){
       return <p role="alert">Could not load the videos. Please try again later.</p>
    }
    const filteredVideo = video.filter((single)=>{
        return single.snippet.title.toLowerCase().includes(search.toLocaleLowerCase());
    });
    
  return (
    <div className={isDark ? "darkMode" : "lightMode"}>
      <div className="top-bar">
        <input
          className="search-input"
          type="text"
          value={search}
          placeholder="search for a video"
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="toggle-btn" onClick={toggleTheme}>
          {isDark ? <MdLightMode /> : <MdDarkMode />}
        </button>
      </div>
      <div className="video-grid">
        {filteredVideo.length === 0 ? (
          <div className="not-found-txt">
            <FaFaceSadTear />
            <h1>VIDEO NOT FOUND</h1>
          </div>
        ) : (
          filteredVideo.map((single) => {
            const vidID = single.id.videoId;
            const vidLink = `https://www.youtube.com/watch?v=${vidID}`;
            return (
              <div key={vidID}>
                <a
                  className="video-card"
                  href={vidLink}
                  target="_blank"
                  rel="noreferer"
                >
                  <img
                    src={single.snippet.thumbnails.medium.url}
                    alt={single.snippet.title}
                  />
                  <p>{single.snippet.title}</p>
                </a>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Youtube
