import "./Header.css"


function Header({ TitleIcon,Title,Words }) {
    let TitleWords
    Title ? TitleWords =  `<img class="HeaderArea-Title__TitleIcon" src="${TitleIcon}"></img> <h1 class="HeaderArea-Title__TitleWord"> ${Title} </h1>` : TitleWords = <></>

    function UrlWord(arr){
        let endArr = ""
        arr.map( element => {
            element.url
            ? endArr += `<a class="HeaderArea-Url__word" href="${element.url}"> ${element.text} </a>`
            : element.id 
                ? endArr += `<a class="HeaderArea-Url__word" href="#${element.id}"> ${element.text} </a>`
                : endArr += `<p class="HeaderArea-Url__word" > ${element.text} </p>`
            
            return endArr
        })

        return endArr
    }

    return(
    <div className="HeaderArea">
        <div className="HeaderArea-Title HdBlock" dangerouslySetInnerHTML={{ __html: TitleWords }} ></div>
        <div className="HdBlock HeaderArea-Url__wordsBox" dangerouslySetInnerHTML={{ __html: UrlWord( Words ) }}  ></div>
    </div>
    )
}

export default Header



