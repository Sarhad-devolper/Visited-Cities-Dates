import './Title.css'

export default function Title(myprops) {
    return (
        <div className="title-style">
            <h1 className="title">{myprops.mytitle}</h1>
            <br/>
            <h2 className="subtitle">{myprops.mysubtitle}</h2>
        </div>
    )
}