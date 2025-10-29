import React, { useEffect, useState } from 'react';
import Blogs from '../BlogsComponents/Blogs';
import Categories from '../CategorysComponents/Categories';
import CategoryBlog from '../CategorysComponents/CategoryBlog';

const Hero = () => {

      const [blogs,setBlogs]=useState([])
    useEffect(()=>{
        fetch('Blogs.json')
        .then(res=>res.json())
        .then(data=>setBlogs(data))
    },[]);

    const [categories,setCategories]=useState([]);
        useEffect(()=>{
        fetch('Catogry.json')
        .then(res=>res.json())
        .then(data=>setCategories(data))
    },[]);
      const [selectId,setSelectId]=useState()
    const handleCategory=(id)=>{
        //    const newCategory=blogs.filter(blog=>blog.id==id)
        setSelectId(id)
    }


    return (
        <div className='container mx-auto px-30 bg-[#F5F5FA] grid grid-cols-12 pt-6 gap-7 flex justify-between'>
           <div className='col-span-8'>
             <Blogs blogs={blogs} selectId={selectId}></Blogs>
           </div>
            <div className='col-span-4 border p-3 border-gray-300 rounded-md'>
                <Categories categories={categories} handleCategory={handleCategory}></Categories>
                <CategoryBlog blogs={blogs} selectId={selectId}></CategoryBlog>
            </div>
        </div>
    );
};

export default Hero;