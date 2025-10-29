import React from 'react';
import Category from './Category';

const Categories = ({categories,handleCategory}) => {
    console.log(categories);
    
    return (
        <div className=' grid grid-cols-2 gap-2 p-2'>
            {/* <h1>Categories:{categories.length}</h1> */}
             {
                categories.map(category=><Category category={category} handleCategory={handleCategory}></Category>)
             }

        </div>
    );
};

export default Categories;