// project import
import CategoriesRoute from '../pages/categories/CategoriesRoute';
import StatesRoute from '../pages/states/StatesRoute';
import UserRoute from '../pages/users/UserRoute';
import dashboard from './dashboard';



// ==============================|| MENU ITEMS ||============================== //

const menuItems = {
  items: [dashboard, UserRoute, CategoriesRoute, StatesRoute]
};

export default menuItems;
