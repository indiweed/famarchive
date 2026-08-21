'use client'

import styles from './LendingPage.module.css';
import { useWindowSize } from '@/hooks/useWindowSize';
import DesktopLending from './DesktopPage/DesktopLending';
import MobileLending from './MobilePage/MobileLending';

export default function LendingPage() {
    const size = useWindowSize();
    
    return (
        <>
            {size.width > 1100 ? <DesktopLending/> : <MobileLending/>}
        </>
    )
}