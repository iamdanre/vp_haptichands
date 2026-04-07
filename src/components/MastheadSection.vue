<template>
  <header
    class="masthead-bg min-h-[30rem] lg:h-screen relative flex flex-col items-center justify-end pt-32 pb-12 sm:pb-16 md:pb-20"
  >
    <div class="text-center">
      <a
        class="inline-block btn-brand px-10 py-5 text-lg rounded shadow cursor-pointer no-underline"
        href="#about"
        @click.prevent="scrollTo('#about')"
      >
        Find Out More
      </a>
    </div>
  </header>
</template>

<script setup>
function scrollTo(hash) {
  const el = document.querySelector(hash)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>
