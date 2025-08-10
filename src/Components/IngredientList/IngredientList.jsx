const IngredientList = (props) => {
    return (
        <ul>
            {
                props.ingredients.map((ingredients, index) => {
                    return (
                        <li key={index} style={{ backgroundColor: ingredients.color }}>
                            <p>{ingredients.name} </p>
                            <button onClick={() => props.addIngredient(ingredients)}>+</button>
                        </li>
                    )
                })
            }

        </ul>
    )
}

export default IngredientList