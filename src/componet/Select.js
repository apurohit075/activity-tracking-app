import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

export default function SelectAutoWidth() {
  const [Status, setStatus] = React.useState('');

  const handleChange = (event) => {
    setStatus(event.target.value);
  };

  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 300 }}>
        <InputLabel id="demo-simple-select-autowidth-label">Status</InputLabel>
        <Select
          labelId="demo-simple-select-autowidth-label"
          id="demo-simple-select-autowidth"
          value={Status}
          onChange={handleChange}
          autoWidth
          label="Status"
        >
          <MenuItem value="">
            <em>Status</em>
          </MenuItem>
          <MenuItem value={20}>Open</MenuItem>
          <MenuItem value={21}>Done</MenuItem>
          <MenuItem value={22}>In Progress</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
