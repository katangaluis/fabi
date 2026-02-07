import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ImageOff } from 'lucide-react';

const GalleryItem = ({ item, onClick }) => {
    const [hasError, setHasError] = useState(false);

    return (
        <motion.div
            layoutId={`card-${item.id}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="gallery-item"
            onClick={() => onClick(item.message)}
        >
            {!hasError ? (
                <img
                    src={item.imageSrc}
                    alt="Gallery Item"
                    className="gallery-image"
                    loading="lazy"
                    onError={() => setHasError(true)}
                />
            ) : (
                <div className="w-full h-64 bg-blue-50 flex flex-col items-center justify-center text-blue-300 p-4">
                    <ImageOff size={48} />
                    <span className="text-sm mt-2 font-medium">Imagen no disponible</span>
                </div>
            )}
        </motion.div>
    );
};

export default GalleryItem;
