var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_TODOAGUA2025_1 = new ol.format.GeoJSON();
var features_TODOAGUA2025_1 = format_TODOAGUA2025_1.readFeatures(json_TODOAGUA2025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TODOAGUA2025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TODOAGUA2025_1.addFeatures(features_TODOAGUA2025_1);
var lyr_TODOAGUA2025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TODOAGUA2025_1, 
                style: style_TODOAGUA2025_1,
                popuplayertitle: 'TODO AGUA 2025',
                interactive: true,
                title: '<img src="styles/legend/TODOAGUA2025_1.png" /> TODO AGUA 2025'
            });
var group_TODOAGUAYALCANTARILLADO = new ol.layer.Group({
                                layers: [lyr_TODOAGUA2025_1,],
                                fold: 'open',
                                title: 'TODO AGUA Y ALCANTARILLADO'});

lyr_GoogleRoad_0.setVisible(true);lyr_TODOAGUA2025_1.setVisible(true);
var layersList = [lyr_GoogleRoad_0,group_TODOAGUAYALCANTARILLADO];
lyr_TODOAGUA2025_1.set('fieldAliases', {'Folio': 'Folio', 'Tipo Queja': 'Tipo Queja', 'Motivo': 'Motivo', 'Estatus': 'Estatus', 'Fecha': 'Fecha', 'Colonia': 'Colonia', 'Atendió': 'Atendió', 'N° Llamadas': 'N° Llamadas', 'Dirección': 'Dirección', 'Zona': 'Zona', 'Ruta': 'Ruta', 'Departamento': 'Departamento', 'Cuadrilla': 'Cuadrilla', 'Solución': 'Solución', 'Última Observación': 'Última Observación', 'F.Programada': 'F.Programada', 'F. Corregida': 'F. Corregida', 'Ruptura': 'Ruptura', 'Motivo Real': 'Motivo Real', 'X (UTM)': 'X (UTM)', 'Y (UTM)': 'Y (UTM)', 'Latitud (WGS 84)': 'Latitud (WGS 84)', 'Longitud (WGS 84)': 'Longitud (WGS 84)', 'Nombre reportó': 'Nombre reportó', 'Teléfono reportó': 'Teléfono reportó', 'NIS': 'NIS', 'Alcantarilla': 'Alcantarilla', 'Medio Capt.': 'Medio Capt.', 'Llamadas X Folio': 'Llamadas X Folio', 'F de Llamadas': 'F de Llamadas', 'Mts. Vactor': 'Mts. Vactor', 'Mts. Rotosonda': 'Mts. Rotosonda', 'Pozos Vactor': 'Pozos Vactor', 'Pozos RotoSonda': 'Pozos RotoSonda', });
lyr_TODOAGUA2025_1.set('fieldImages', {'Folio': 'Range', 'Tipo Queja': 'TextEdit', 'Motivo': 'TextEdit', 'Estatus': 'TextEdit', 'Fecha': 'TextEdit', 'Colonia': 'TextEdit', 'Atendió': 'TextEdit', 'N° Llamadas': 'Range', 'Dirección': 'TextEdit', 'Zona': 'TextEdit', 'Ruta': 'Range', 'Departamento': 'TextEdit', 'Cuadrilla': 'TextEdit', 'Solución': 'TextEdit', 'Última Observación': 'TextEdit', 'F.Programada': 'TextEdit', 'F. Corregida': 'TextEdit', 'Ruptura': 'TextEdit', 'Motivo Real': 'TextEdit', 'X (UTM)': 'TextEdit', 'Y (UTM)': 'TextEdit', 'Latitud (WGS 84)': 'TextEdit', 'Longitud (WGS 84)': 'TextEdit', 'Nombre reportó': 'TextEdit', 'Teléfono reportó': 'TextEdit', 'NIS': 'Range', 'Alcantarilla': 'TextEdit', 'Medio Capt.': 'TextEdit', 'Llamadas X Folio': 'Range', 'F de Llamadas': 'TextEdit', 'Mts. Vactor': 'TextEdit', 'Mts. Rotosonda': 'TextEdit', 'Pozos Vactor': 'TextEdit', 'Pozos RotoSonda': 'TextEdit', });
lyr_TODOAGUA2025_1.set('fieldLabels', {'Folio': 'no label', 'Tipo Queja': 'no label', 'Motivo': 'no label', 'Estatus': 'no label', 'Fecha': 'no label', 'Colonia': 'no label', 'Atendió': 'no label', 'N° Llamadas': 'no label', 'Dirección': 'no label', 'Zona': 'no label', 'Ruta': 'no label', 'Departamento': 'no label', 'Cuadrilla': 'no label', 'Solución': 'no label', 'Última Observación': 'no label', 'F.Programada': 'no label', 'F. Corregida': 'no label', 'Ruptura': 'no label', 'Motivo Real': 'no label', 'X (UTM)': 'no label', 'Y (UTM)': 'no label', 'Latitud (WGS 84)': 'no label', 'Longitud (WGS 84)': 'no label', 'Nombre reportó': 'no label', 'Teléfono reportó': 'no label', 'NIS': 'no label', 'Alcantarilla': 'no label', 'Medio Capt.': 'no label', 'Llamadas X Folio': 'no label', 'F de Llamadas': 'no label', 'Mts. Vactor': 'no label', 'Mts. Rotosonda': 'no label', 'Pozos Vactor': 'no label', 'Pozos RotoSonda': 'no label', });
lyr_TODOAGUA2025_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});