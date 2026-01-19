// import React, { useState } from 'react';

// const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("https://dummyjson.com/products")
//       .then(res => res.json())
//       .then(data => {
//         setProducts(data.products);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error(err);
//         setLoading(false);
//       });
//   }, []);

// function Filter() {
//   const [searchTerm, setSearchTerm] = useState('');

  
//   const filteredPeople = people.filter(person => {
//     return person.name.toLowerCase().includes(searchTerm.toLowerCase());
//   });

 
//   return (
//     <div>
//       <h1>People List</h1>
//       <input
//         type="text"
//         placeholder="Search names..."
//         onChange={event => setSearchTerm(event.target.value)}
//         value={searchTerm}
//       />
//       <ul>
//         {filteredPeople.map(person => (
//           <li key={person.id}>
//             {person.name} ({person.age})
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default Filter;
