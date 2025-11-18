function initDataTable(tableId, searchContainerId) {
    // Initialisation de DataTable avec les options personnalisées
    var dataTableInstance = $(`#${tableId}`).DataTable({
        "paging": true,
        "searching": true,
        "ordering": true,
        "info": true,
        "autoWidth": false,
        "responsive": true,
        "language": {
            "emptyTable": "Aucun élément trouvé",
            "infoEmpty": "Aucune donnée disponible",
            "loadingRecords": "Chargement . . . ",
            "processing": "En cours . . .",
            "search": "",
            "searchPlaceholder": "Entrez un filtre",
            "zeroRecords": "Aucun élément trouvé",
            "paginate": {
                "first": "Premier",
                "last": "Dernier",
                "next": "Suivant",
                "previous": "Précédent"
            },
            "lengthMenu": " ",
        },
        "order": [[0, "asc"]],
        "columnDefs": [
            {"type": "date-fr", "targets": 1}
        ],
        "fnDrawCallback": function () {
            var table = this.api();
            var info = table.page.info();

            // Création du menu déroulant avec options personnalisées
            var lengthMenuHtml = `
                <div id="customLengthMenuContainer" style="display: inline-block; padding: 4px; border-radius: 8px;">
                    <label style="font-weight: normal; color: #333;">&nbsp; Ligne par page
                        <select id="customLengthMenu" style="padding: 8px !important; border: 1px solid #ccc !important; border-radius: 4px !important; background-color: white !important; color: #333 !important; font-size: 14px !important; width: auto !important;">
                            <option value="10">10</option>
                            <option value="25">25</option>
                            <option value="50">50</option>
                            <option value="100">100</option>
                        </select>
                    </label>
                </div>`;

            // Mise à jour de l'info affichée avec le menu déroulant
            $('.dataTables_info').html(
                lengthMenuHtml + ' ' + (info.start + 1) + ' à ' + info.end + ' sur ' + info.recordsTotal
            );

            // Mise à jour du nombre de lignes affichées en fonction de la sélection du menu
            $('#customLengthMenu').val(table.page.len());
            $('#customLengthMenu').on('change', function () {
                var val = $(this).val();
                table.page.len(val).draw();
            });
        }
    });

    // Personnalisation du champ de recherche
    $(`#${searchContainerId}`).empty();
    $('.dataTables_filter input')
        .detach()
        .appendTo(`#${searchContainerId}`);

    // Application de styles au champ de recherche
    $(`#${searchContainerId} input`).css({
        'border': '2px solid #ccc',
        'padding': '1px',
        'width': '250px',
        'border-radius': '20px'
    });

    // Ajout de l'icône de recherche
    $(`#${searchContainerId} input`).after('<i class="fa fa-search" style="vertical-align: middle;"></i>');
    $('.fa-search').css({
        'padding': '15px',
        'font-size': '20px',
        'color': '#555'
    });

    // Rendre l'icône cliquable pour lancer la recherche
    $('.fa-search').click(function () {
        var searchTerm = $(`#${searchContainerId} input`).val();
        dataTableInstance.search(searchTerm).draw();
    });

    return dataTableInstance;
}

// Utilisation de la fonction avec les identifiants de la table et du conteneur de recherche
//var dataTableInstance = initDataTable('historiqueTable', 'customSearchContainer');
document.addEventListener('DOMContentLoaded', function () {
    var dataTableInstance = initDataTable('table', 'customSearchContainer_reunions');
    });
