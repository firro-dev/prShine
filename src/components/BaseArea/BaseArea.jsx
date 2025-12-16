import "./BaseArea.css"

function BaseArea( {Title,Words,Button,Img} ){

    function ImgChecker( Img ){
        if(Img.img){
            return(`<img src="${Img.img}" class="BaseArea-Img"></img>`)
        } else return (`<div class="BaseArea-Img"></div>`)
    }


    return(
        <div className="BaseArea">
            <div className="BaseArea-Box">
                <h1 className="BaseArea-Title"> {Title} </h1>
                <div className="BaseArea-BlockWords">
                    <p className="BaseArea-Words"> {Words} </p>
                </div>
                <a  href={`${Button?.src}`} target="_blank" ><button className="BaseArea-Button"> {Button?.text} </button></a>
            </div>
            <div className="BaseArea-ImgBox" dangerouslySetInnerHTML={{ __html: ImgChecker(Img) }} />
        </div>
    )
}

export default BaseArea 