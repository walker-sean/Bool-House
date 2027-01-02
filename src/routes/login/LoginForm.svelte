<script lang="ts">
	import { resolve } from '$app/paths';
	const registerHref = resolve('/register');
</script>

<fieldset class="fieldset w-xs rounded-box border border-base-300 bg-base-200 p-4">
	<label class="label" for="email">Email</label>
	<input required class="input" type="email" placeholder="example@example.com" id="email" />

	<label class="label" for="password">Password</label>
	<input required class="input" type="password" id="password" />

	<button class="btn mt-4 btn-neutral">Login</button>

	<div class="divider">OR</div>

	<a class="btn btn-ghost" href={registerHref}>Register</a>
</fieldset>
