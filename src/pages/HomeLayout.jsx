import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
const HomeLayout = () => {
  return <>
    <Header/>
    <nav><span className='text-4xl text-primary'>Comfy Store</span></nav>
    <section className='align-element py-20'>
      <Outlet />  
    </section>
    <footer>Footer</footer>
  </>
};
export default HomeLayout;