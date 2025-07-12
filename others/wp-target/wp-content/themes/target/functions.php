<?php
    add_action( 'wp_enqueue_scripts', 'add_styles');
    
    function add_styles(){
        wp_enqueue_style('style', get_stylesheet_uri());

        wp_enqueue_style('custom-style', get_template_directory_uri() . '/css/main.css');
    }
?>