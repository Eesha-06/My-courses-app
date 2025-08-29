import { useState } from 'react'
import './App.css'
function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <div>
        
          <img src="profile.png" height="250" width="250" alt="My photo" />  
      </div>

      <div className="card">
        
        <p>
          Hi I am Eesha.A student at KLU.
        </p>
        <table border="1">
  <tr>
    <th>S.No</th>
    <th>Subject Name</th>
    <th>Course code</th>
    <th>Faculty Name</th>
  </tr>
  <tr>
    <td>1</td>
    <td>FRONT END DEVELOPMENT FRAMEWORKS</td>
    <td>24SDCS01</td>
    <td>Dineshnath Gopinath</td>
  </tr>
   <tr>
      <td>2</td>
      <td>OBJECT ORIENTED PROGRAMMING</td>
      <td>24SC2006</td>
      <td>SUDHAKAR ATCHALA</td>
    </tr>

    
    <tr>
      <td>3</td>
      <td>DATABASE MANAGEMENT SYSTEMS</td>
      <td>24AD2103</td>
      <td>Kallipalli Venkata Raju</td>
    </tr>
    <tr>
      <td>4</td>
      <td>COMPUTER NETWORKS</td>
      <td>24CS2202</td>
      <td>Tushar Kanti DE</td>
      </tr>
     <tr>
      <td>5</td>
      <td>DATA ANALYTICS AND VISUALIZATION</td>
      <td>24AD01HF</td>
      <td>venkateswara Rao Cheekati</td>
    </tr>
     <tr>
      <td>6</td>
      <td>ARTIFICIAL INTELLIGENCE AND MACHINE LEARNING</td>
      <td>24AD2001</td>
      <td>yerakamma chapala</td>
    </tr>
  </table>
  

      </div>
    </>
  )
}

export default App






