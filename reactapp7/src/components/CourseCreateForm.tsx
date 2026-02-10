'use client';

import React, { useState } from "react";
import { TextField, Button, MenuItem, Select, InputLabel, SelectChangeEvent, FormControl } from "@mui/material";
import { Course } from "@/course/entity/Course";

const categoryApi: Record<string, string> = {
    "Programació": "electronics",
    "Disseny": "jewelery",
    "Màrqueting": "men's clothing",
    "Altres": "women's clothing"
};

const CreateCourseForm = ({ onSubmit }: { onSubmit: (course: Course) => void }) => {
    const [formData, setFormData] = useState<Course>({
        id: '',
        title: '',
        description: '',
        price: 0,
        category: '',
        image: '',
        rating: {
            rate: 0,
            count: 0,
        },
    });

    const [selectedCategory, setSelectedCategory] = useState<string>("");

    const handleCategoryChange = (event: SelectChangeEvent) => {
        const displayCategory = event.target.value;
        setSelectedCategory(displayCategory);
        setFormData({ ...formData, category: categoryApi[displayCategory] });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.title || !formData.description || !formData.category) {
            alert("Omple tots els camps.");
            return;
        }
        onSubmit(formData);
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-96 flex flex-col items-center">
                <h1 className="text-2xl font-bold mb-6">CREAR CURS</h1>
                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
                    <TextField label="ID" variant="outlined" fullWidth value={formData.id} onChange={(e) => setFormData({ ...formData, id: e.target.value })} />
                    <TextField label="Títol" variant="outlined" fullWidth value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                    <TextField label="Descripció" variant="outlined" fullWidth value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                    <TextField label="Preu" type="number" variant="outlined" fullWidth value={formData.price} onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })} />

                    <FormControl fullWidth>
                        <InputLabel>Categoría</InputLabel>
                        <Select
                            value={selectedCategory}
                            label="Categoría"
                            onChange={handleCategoryChange}
                        >
                            <MenuItem value="Programació">Programació</MenuItem>
                            <MenuItem value="Disseny">Disseny</MenuItem>
                            <MenuItem value="Màrqueting">Màrqueting</MenuItem>
                            <MenuItem value="Altres">Altres</MenuItem>
                        </Select>
                    </FormControl>
                    
                    <Button type="submit" sx={{ backgroundColor: '#344494', color: 'white', borderRadius: '25px', padding: '10px', textTransform: 'none', fontWeight: 'bold', marginTop: '20px' }} fullWidth>
                        Crear curs
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default CreateCourseForm;
