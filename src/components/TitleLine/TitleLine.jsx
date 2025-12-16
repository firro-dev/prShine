import "./TitleLine.css"

function TitleLine({Title}){

    return(
        <>
            <div className="TitleLine">
                <h1 className="TitleLine__text">{Title}</h1>
            </div>
        </>
    )
}

export default TitleLine