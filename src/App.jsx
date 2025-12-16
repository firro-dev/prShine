
import './App.css'
import BaseArea from './components/BaseArea/BaseArea'

import Header from './components/Header/Header'
import ImgComponent from './components/ImgComponent/ImgComponent'

import TitleLine from './components/TitleLine/TitleLine'

function App() {

  return (
    <>
    <Header 
        TitleIcon={"./icon/starIcon.png"}
        Title={"Shine"}

        Words={[
          {text:"✦ Origin",url: "#origin"}, 
          {text:"✦ Discord",url: "https://media1.tenor.com/m/ykQ_uaGvF8UAAAAC/niko-one-shot.gif"}, 
        ]}> 
        
      </Header>
      

      <BaseArea Title={"New beginning"} Words={"It's time to shine..? It's time to shine."} Button={{text: "Discord", src: "https://media1.tenor.com/m/ykQ_uaGvF8UAAAAC/niko-one-shot.gif"}} Img={{img: "./img/StarsImg.png"}} />


      
      
      
      <div className='ImgComponentDiv'  style={{ display: 'flex', justifyContent: 'space-around',marginBlock: '100px', paddingInline: '6%', boxSizing: 'border-box',flexWrap: 'wrap' }} >
    
      <span id='origin' ></span>
      <TitleLine Title={"- Origin -"}></TitleLine>

      <ImgComponent 
      Title={"The Refuge"} 
      Words={"That's a special thing I suppose, to cherish these sights, even in their decay. [SPm]"} 
      ImgSrc={"./img/TheRefr.png"}
      imgIcon={ [{img: "./icon/starIcon.png"},{img: "./icon/starIcon.png"},{img: "./icon/starIcon.png"}] }
      ></ImgComponent>

      <ImgComponent 
      Title={"Lightum"} 
      Words={" Is it that, just faintly, you can still hear the echo of the bells? [SPm]"} 
      ImgSrc={"./img/Lightum.png"}
      imgIcon={ [{img: "./icon/starIcon.png"},{img: "./icon/starIcon.png"},{img: "./icon/starIcon.png"}] }
      ></ImgComponent>

      </div>

    </>
  )
}

export default App
