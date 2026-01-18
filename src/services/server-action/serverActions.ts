// функція виконується тільки на сервері, ніколи в браузері
'use server'
//Функція для оновлення кешу сторінки (щоб побачити нові дані)
import {revalidatePath} from "next/cache";
//Функція для перенаправлення на іншу сторінку
import {redirect} from "next/navigation";
//Правила валідації
import {carSchema} from "@/lib/validations/car";
// Типи для обробки помилок валідації
import {ZodError} from "zod";


//Функція, що приймає дані з форми
export const addCar = async (formData: FormData) => {
    try{
        // Отримуємо дані з форми
        const rawData = {
            // отримуємо значення поля "brand", кажемо TypeScript: "це точно рядок"
            brand: formData.get('brand') as string,
            price: Number(formData.get('price')),
            year: Number(formData.get('year'))
        }

        // Валідація через Zod
        //Якщо щось не так → викине помилку (ZodError) і код піде в catch
        //parse - метод Zod, який перевіряє дані і повертає їх, якщо все ОК
        const validatedData = carSchema.parse(rawData)
        console.log('Validated data:', validatedData);

        // POST запит на API
        const response = await fetch('http://owu.linkpc.net/carsAPI/v1/cars', {
            method: 'POST',
            //- кажемо серверу: "шлю JSON"
            headers: {
                'Content-Type': 'application/json',
            },
            //перетворюємо об'єкт у JSON-текст
            body: JSON.stringify(validatedData)
        });

        // Читаємо відповідь до перевірки статусу
        const responseText = await response.text();
        console.log('Response status:', response.status);

        //Якщо сервер відповів помилкою (не 200 OK) → викидаємо помилку
        if (!response.ok) {
            throw new Error(`Failed to create car: ${response.status} - ${responseText}`);
        }

        // Оновлюємо кеш сторінки зі списком машин
        revalidatePath('/see');

//якщо щось пішло не так
    } catch (error) {
        // Обробка помилок валідації Zod
        if (error instanceof ZodError) {
            const errors = error.issues.map((issue) =>
                `${issue.path.join('.')}: ${issue.message}`
            ).join(', ');

            // Логуємо помилки валідації в консоль
            console.error('Validation errors:', errors);
            return; // Виходимо з функції
        }

        //Якщо це Error → беремо його повідомлення
        // Якщо щось незрозуміле → пишемо "Невідома помилка"
        console.error('Error:', error instanceof Error ? error.message : 'Невідома помилка');
        return; // Виходимо з функції
    }

    // Перенаправляємо на сторінку зі списком після успішного додавання
    redirect('/see');
}
