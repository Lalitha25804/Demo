const Products = () => {
    const cars = ["benz", "bmw", "audi", "ferrari"];

 const students =[
    { 
        name:"john",
        age: 20,
        phone:2838456789,
    },
    {
        name: "doe",
        age:22,
        phone:2567887654,
    },

    {
        name : "smith",
        parentNo: 3454657890,
        mobile:9876543458,

    }
 ]


 return ( 
<> 
{ 
    cars.map((car) => {
        return (
            <h1>{car}</h1>
        )
    })
}

{
    students.map((person) => {
        return (
            <h1>User name is = 
                {person.name} --- mobile - 
                {person.mobile}</h1>
                )
            
    })
}

</>
)

}     
   export default Products;