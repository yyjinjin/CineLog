import styles from '@/components/Header/Header.module.css'
import SearchInput from '../SearchInput/SearchInput'
import { Link } from 'react-router'

export default function Header() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerWrap}>
          <div className={styles.logo}>
            <img src="/images/logo.svg" alt="CINÉ LOG 로고" />
          </div>
          <nav className={styles.nav}>
            <li>발견하기</li>
            <li>내 컬랙션</li>
            <li>관람 일지</li>
            <li>마이페이지</li>
          </nav>
          <div className={styles.headerLast}>
            <div className={styles.searchWrap}>
              <SearchInput/>
            </div>
            <div className={styles.profileWrap}>
              
            </div>
          </div>
        </div>
      </header>
    </>
  )
}