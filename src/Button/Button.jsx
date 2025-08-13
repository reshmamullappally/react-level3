import styles from './Button.module.css';

function Button()
{
    const inline_styles={
        "backgroundColor":"green",
    }
    return(
        <>
        <h1>Styles in  React</h1>
        <button className={styles.button}>Module Style</button>
        <button className='external-style'>External Style</button>
        <button style={inline_styles}>InLine style</button>
        </>
    );
}
export default Button