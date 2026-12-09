
import styles from "./LoaderPage.module.css";
import clsx from 'clsx';
export const LoaderPage = () => {
  return (
    <>
      <div
        style={{
          height: window.innerHeight - 100,
          display: "flex",
          alignItems: "center",
          width: "100%",
          background: "transparent",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div className={styles.logoContainer}>
          <img
            alt="logo"
            className={styles.logo}
            style={{ height: "60px" }}
            src="/images/logo.png"
          />
          {/* <Box sx={{
                        width: "300px"
                    }}>
                        <DotLottieReact
                            src="https://lottie.host/a64b782b-ea96-4d40-8db8-afa1f4b6c7ed/4haTHNneDm.lottie"
                            loop
                            autoplay
                        />
                    </Box> */}
          <div
            className={clsx(styles.loadingDots, "m-3")}
          >
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoaderPage;
