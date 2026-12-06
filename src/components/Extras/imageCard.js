import React from 'react';
import Image from 'react-bootstrap/Image';

function ImageCard(props) {
    return (
        <div>
            <Image loading="lazy" decoding="async" alt="" className="image-card" src={props.image}/>
        </div>
    );
}

export default ImageCard;