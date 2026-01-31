
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import FaceIcon from '@mui/icons-material/Face';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { useNavigate } from "react-router";
import HomeIcon from '@mui/icons-material/Home';
import LocalActivityIcon from '@mui/icons-material/LocalActivity';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
const actions = [
  { icon:<HomeIcon />, name:"Home",path:"/"},
  {icon:<LocalActivityIcon/>, name:"Activity",path:"/c"},
  {icone:<AccessTimeIcon/>,name:"Comment on Activity Coming Soon"},
  {icone:<FaceIcon/>, name:"More about Owner"},
  {icon:<AddCircleOutlineIcon/>,name:"Create Activity"},
 
 
];

export default function BasicSpeedDial() {
  let navigate = useNavigate();
  return (
   
      <SpeedDial
        ariaLabel="SpeedDial basic example"
        sx={{ position: 'absolute', bottom: 16, right: 16 }}
        icon={<SpeedDialIcon />}
      >
        {actions.map((action) => (
          <SpeedDialAction
            key={action.name}
            icon={action.icon}
            slotProps={{
              tooltip: {
                title: action.name,
              },
            }}
            onClick={()=>{
              navigate(action.path)
            }}
          />
        ))}
      </SpeedDial>
  
  );
}
