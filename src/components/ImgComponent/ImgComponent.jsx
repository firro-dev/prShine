import "./ImgComponent.css"

function ImgComponent({ImgSrc,Title,Words,imgIcon})
{

    function MainImgCheker(ImgSrc){
        let Img = ""
        if(ImgSrc){
            return Img += `<img src=${ImgSrc} class="ImgComponent__Img"></img>`
        }
        return Img
    }

    function ImgIconAdd(imgIcon){
        let Icons = ""
        if(imgIcon){
        imgIcon.map(icon => {
            Icons += `<img src="${icon?.img}" class="ImgComponent__IconBoxIcon" ></img>`
            return Icons
        })
        }
        return Icons
    }

    return(
        <div className="ImgComponent">
            <span dangerouslySetInnerHTML={{ __html: MainImgCheker(ImgSrc) }} ></span>
            <div className="ImgComponent__WordsBox">
                <h1 className="ImgComponent__WordsBoxTitle">
                    {Title}
                </h1>
                <p className="ImgComponent__WordsBoxWords">
                    {Words}
                </p>
            
                <div className={"ImgComponent__IconBox"} dangerouslySetInnerHTML={{ __html: ImgIconAdd(imgIcon) }} />
            </div>
        </div>
    )
}

export default ImgComponent