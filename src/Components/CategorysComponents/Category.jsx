import React from 'react';

const Category = ({category,handleCategory}) => {
    const {id,name}=category;
    return (
        <div className=''>
            <h1 onClick={()=>handleCategory(id)} className='btn text-sm p-2'>{name}</h1>
        </div>
    );
};

export default Category;