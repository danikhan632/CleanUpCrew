import React, { useState,useEffect } from "react"
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { LazyLoadImage, trackWindowScroll } from 'react-lazy-load-image-component';
const bull = (
  <Box
    component="span"
    sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
  >
    •
  </Box>
);

export default function PostCard(data_obj) {
  //console.log(data_obj);
  
  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent>
        <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
          {(data_obj.data.data.title)}
        </Typography>
        <LazyLoadImage width="100%" height="auto" src={(data_obj.data.data.img_url)} />
        <Typography variant="body2">
          Price: {(data_obj.data.price)}
          <br />
          Location: {Object.entries(data_obj.data.data.location).map(([key, value]) => `${key}: ${value}`).join(', ')}
        </Typography>
        <Typography variant="body2">
          Priority: {(data_obj.data.priority)}
          <br />
          Time: {new Date(data_obj.data.data.time.seconds * 1000).toLocaleString()}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>

  );
}
