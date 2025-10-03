import './Section.css'
export default function Sections({children}){
    return(
        <>
            <h2 className = "section-title">{children}</h2>
            <hr/>
        </>
    );
}