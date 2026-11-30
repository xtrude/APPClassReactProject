import image from '../assets/image.jpg' 
import './Banner.css'

export default function Banner(){

return(
    <div className="bannerArea">
        <img src={image} className="bannerImage" />
     <div className="bannerText">
         <h1>Explore the Great Outdoors!</h1>
         <p>Travel with ease and confidence. Your adventure awaits.</p>
    </div>
  </div>
)
}