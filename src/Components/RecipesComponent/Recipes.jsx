import './Recipe.css'
export default function Recipes({title,imageDirectory,ingredients,steps, ...props}){
    return(
        <>
            <div className="card" style={{width: "18rem;"}}>
            <img src={imageDirectory} className="card-img-top" alt={props.alt}/>
            <div className="card-body"> 
                <h3>{title}</h3>
                <div className = "items-container">
                    <span className = "items">
                        <h5>Ingredients</h5>
                        <ul>
                            {ingredients.map((item,index) => <li key = {index}>{item}</li>)}
                        </ul>
                    </span>

                    <span className = "items">
                        <h5>Steps</h5>
                        <ol>
                            {steps.map((item, index) => <li key = {index}>{item}</li>)}
                        </ol>
                    </span>
                </div>
            </div>
            </div>
        </>
    );
}