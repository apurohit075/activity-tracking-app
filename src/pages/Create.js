import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Select from "../componet/Select"
export default function MultilineTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          id="outlined-multiline-flexible"
          label="Title"
          multiline
          maxRows={4}
        />
       
        
      </div>
      <div>
         <TextField
          id="outlined-textarea"
          label="Discreption"
          placeholder="Placeholder"
          rows={4}
          multiline
        />
      </div>
      <Select></Select>
      
    </Box>
  );
}