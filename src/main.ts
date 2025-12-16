import 'reflect-metadata';
import { app } from './infrastructure/http/server';
import { sequelize } from './infrastructure/database/sequelize';
import { initializeAssociations } from './infrastructure/database/associations';


const PORT = 4000;

async function bootstrap() {
    try {
        await sequelize.authenticate();
        console.log('Database connection established.');

        // Initialize associations
        initializeAssociations();

        // Sync models (in production, use migrations)
        await sequelize.sync();
        console.log('Database synced.');

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

bootstrap();
