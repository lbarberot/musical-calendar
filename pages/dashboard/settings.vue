<template>
  <div class="content"></div>
  <form action="">
    <h2 class="form-field">Apparence</h2>
    <!-- <FormField
          type="file"
          id="edit_user_avatar"
          label="Avatar"
          :showLabel="true"
          infosSup="Taille recommandée 60 x 60"
        /> -->
    <div class="form-field">
      <fieldset>
        <legend class="sr-only">Thème</legend>
        <div class="form-field_inner radio">
          <FormField
            type="radio"
            id="edit_user_theme_light"
            value="light"
            name="user_theme_radio"
            label="Thème clair"
            :showLabel="true"
          />
        </div>
        <div class="form-field_inner radio">
          <FormField
            type="radio"
            id="edit_user_theme_dark"
            value="dark"
            name="user_theme_radio"
            label="Thème sombre"
            checked
            :showLabel="true"
          />
        </div>
        <div class="form-field_inner radio">
          <FormField
            type="radio"
            id="edit_user_theme_noel"
            value="noel"
            name="user_theme_radio"
            label="Thème Noël"
            :showLabel="true"
          />
        </div>
      </fieldset>
    </div>
    <FormField type="submit" value="Enregistrer" />
  </form>
  <form action="">
    <h2 class="form-field">Changer de mot de passe</h2>
    <FormField
      type="text"
      id="edit_user_username"
      placeholder="Nouveau nom d'utilisateur"
      label="Nouveau nom d'utilisateur"
      :labelHidden="true"
    />
    <FormField
      type="password"
      id="edit_user_password_old"
      placeholder="Ancien mot de passe"
      label="Ancien mot de passe"
      :labelHidden="true"
    />
    <FormField
      type="password"
      id="edit_user_password_new"
      placeholder="Nouveau mot de passe"
      label="Nouveau mot de passe"
      :labelHidden="true"
    />
    <FormField type="submit" value="Changer de mot de passe" />
  </form>
</template>
