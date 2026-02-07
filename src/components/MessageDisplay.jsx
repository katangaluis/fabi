import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cloud } from 'lucide-react';

const letterVariants = {
    hidden: {
        opacity: 0,
        scale: 0.5,
        rotateX: 90
    },
    visible: {
        opacity: 1,
        scale: 1,
        rotateX: 0,
        transition: {
            duration: 0.6,
            type: "spring",
            damping: 15
        }
    },
    exit: {
        opacity: 0,
        scale: 0.8,
        rotateX: -45,
        transition: { duration: 0.4 }
    }
};

const MessageDisplay = ({ message, onClose }) => {
    return (
        <AnimatePresence>
            {message && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="modal-overlay"
                    onClick={onClose} // Close when clicking outside
                >
                    <motion.div
                        variants={letterVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="letter-container"
                        onClick={(e) => e.stopPropagation()} // Prevent click propagation
                    >
                        <div className="envelope-top">
                            <Cloud size={48} color="#87CEEB" fill="#E0F7FA" />
                        </div>

                        <div className="letter-content">
                            <h2 className="text-2xl font-bold text-gray-700 mb-6" style={{ color: '#4682B4' }}>
                                Un Mensaje Para Ti
                            </h2>
                            <p className="text-xl leading-relaxed text-gray-600 font-medium">
                                "{message}"
                            </p>

                            <button onClick={onClose} className="modal-close-btn">
                                Guardar en el Corazón
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default MessageDisplay;
