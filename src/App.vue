<template>
  <div class="app-layout">
    <RouterView name="navbar" />

    <main class="main-content">
      <RouterView :key="$route.fullPath" />
    </main>
  </div>
</template>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,100..900;1,100..900&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=WindSong:wght@400;500&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    background-color: #11121a; 
    color: #ffffff;
    font-family: 'Poppins', 'Inter', system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden; 
  }

  .app-layout {
    display: flex;
    flex-direction: row; 
    min-height: 100vh;
    width: 100%;
  }

  .main-content {
    flex: 1; 
    background-color: #11121a;
    display: flex;
    flex-direction: column;
  }
</style>