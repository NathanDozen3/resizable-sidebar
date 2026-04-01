<?php
/* Plugin Name: Resizable Sidebar
 * Description: Adds resizable functionality to the WordPress editor sidebar.
 * Version: 1.0
 * Author: Nathan Johnson
 */

add_action('enqueue_block_editor_assets', function() {
    wp_enqueue_script(
        'resizable-sidebar',
        plugins_url('resizable-sidebar.js', __FILE__),
        array('wp-dom-ready'),
        filemtime(plugin_dir_path(__FILE__) . 'resizable-sidebar.js'),
        true
    );
});
