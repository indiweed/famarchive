import styles from './DesktopLending.module.css';
import Button from '@/app/ui/btn/Button';

export default function DesktopLending() {
    return (
        <div className={styles.desktop_lending}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h1>FamAlbum</h1>
                    <nav className={styles.header_nav}>
                        <a href="#">Преимущества</a>
                        <a href="#">Как это работает</a>
                        <a href="#">Примеры</a>
                    </nav>
                    <div className={styles.action_btn}>
                        <Button type='ghost' size='medium'>Войти</Button>
                        <Button>Создать альбом</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}