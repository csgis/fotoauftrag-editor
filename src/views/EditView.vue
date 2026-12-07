<!-- 

	Was macht diese Componente?
	Wofür ist die Compoente da?
	
	Welche $props gibt es?
	
	Beispiel Code:
		<Dummy></Dummy>
	
	2019-06-08	init

-->

<template>
	<div class="EditView view" :class="elmClasses">
		<DocForm></DocForm>
	</div>
</template>

<script>
	// @ is an alias to /src
	import { EventBus } from '@/event-bus.js'
	import DocForm from './../components/DocForm.vue'

	export default {
		name: 'EditView',
		components: {
			DocForm,
		},
		mixins: [],
		props: {
			//imageObject: [Object, Boolean],
			//text: [String],
		},
		data() {
			return {}
		},
		watch: {},
		computed: {
			app(){
				return this.$root
			},
			elmClasses(){
				let classes = []
				
				//classes.push('new_class')
				
				return classes
			},
		},
		methods: {},
		created(){},
		mounted(){},
		unmounted(){},
	}
</script>

<style lang="less">
	@import "../less/vars.less";
	@import (reference) "../less/mixins.less";
	@import (reference) "../less/atoms.less";
	
	.EditView {}
	
	@media @{mq-xs} {}
	@media @{mq-sm} {}
	@media @{mq-md} {}
	@media @{mq-dt} {}
	@media @{mq-lg} {}
	@media @{mq-xl} {}
</style>
