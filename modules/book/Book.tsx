import { Table } from '@/@types';
import { GetAll } from '@/service';
import { getTranslations } from 'next-intl/server';
import BookContent from './bookContent';

async function Book() {
    const t = await getTranslations('bookingForm');
    const Tables: { data: Table[] } = await GetAll("/restaurant-tables");
    const options = Tables.data.map((table) => ({
        value: String(table.id),
        label: `${t('table')} ${table.tableNumber} (${table.status})`,
    }));
    return <BookContent options={options} />
}

export default Book
