const BurgerStack = (props) => {
    return (
        <ul>
            {
                props.burgerIngredients.map((ingredients, index) => {
                    return (
                        <li key={index} style={{ backgroundColor: ingredients.color }}>
                            <p>{ingredients.name}</p>
                            <button onClick={() => props.removeIngredients(ingredients)}>X</button>
                        </li>
                    )
                })
            }

        </ul>
    )
}

export default BurgerStack