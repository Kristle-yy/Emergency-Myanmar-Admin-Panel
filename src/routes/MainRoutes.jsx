import { lazy } from 'react';

// project imports
import Loadable from 'components/Loadable';
import DashboardLayout from 'layout/Dashboard';
import UserList from '../pages/users/view/UserList';
import UserDetail from '../pages/users/view/UserDetail';
import UserCreate from '../pages/users/entry/UserCreate';
import UserUpdate from '../pages/users/entry/UserUpdate';
import CategoriesList from '../pages/categories/view/CategoriesList';
import StatesList from '../pages/states/view/StatesList';
import CategoriesUpdate from '../pages/categories/entry/CategoriesUpdate';
import CategoriesDetail from '../pages/categories/entry/CategoriesDetail';


// render- Dashboard
const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/default')));


// ============================== MAIN ROUTING ============================== //

const MainRoutes = {
  path: '/',
  element: <DashboardLayout />,
  children: [
    {
      path: '/',
      element: <DashboardDefault />
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'default',
          element: <DashboardDefault />
        }
      ]
    },
    {
      path: '/users/list',
      element: <UserList />
    },
    {
      path: '/users/create',
      element: <UserCreate />
    },
    {
      path: '/users/:id',
      element: <UserDetail />
    },
    {
      path: '/users/update/:id',
      element: <UserUpdate />
    },

    {
      path: '/categories/list',
      element: <CategoriesList />
    },

    {
      path: '/states/list',
      element: <StatesList />
    },

    {
      path: '/categories/update/:id',
      element: <CategoriesUpdate />
    },

        {
      path: '/categories/:id',
      element: <CategoriesDetail />
    },
  ]
};

export default MainRoutes;