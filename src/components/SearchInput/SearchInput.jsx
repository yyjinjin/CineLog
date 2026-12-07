import styles from '@/components/SearchInput/SearchInput.module.css'
export default function SearchInput(){
  return (
    <>
      <input 
        className={styles.searchInput}
        placeholder='영화를 검색해 보세요.'
      >
      </input>
    </>
  )
}