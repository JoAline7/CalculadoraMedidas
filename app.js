/**
 * CalcMedidas — app.js
 * Lógica de navegación, conversión de medidas e IMC.
 */

// ============================================
// showSection: navega entre secciones sin recargar
// ============================================
function showSection(nombre) {
    document.querySelectorAll('.section').forEach(function(s) {
        s.classList.remove('active');
    });
    document.querySelectorAll('.nav-item').forEach(function(n) {
        n.classList.remove('active');
    });

    var sec = document.getElementById('section-' + nombre);
    if (sec) sec.classList.add('active');

    var idx = { home: 0, calculadora: 1, imc: 2 };
    var items = document.querySelectorAll('.nav-item');
    if (idx[nombre] !== undefined) items[idx[nombre]].classList.add('active');
}

// ============================================
// calcularConversion: convierte entre unidades de longitud
// Método: unidad base metros (valor × factor_origen / factor_destino)
// ============================================
function calcularConversion() {
    var valor   = parseFloat(document.getElementById('input-valor').value);
    var desde   = document.getElementById('select-desde').value;
    var hasta   = document.getElementById('select-hasta').value;
    var result  = document.getElementById('input-resultado');

    if (isNaN(valor)) {
        alert('Ingrese un valor numérico en el campo Medidas.');
        document.getElementById('input-valor').focus();
        return;
    }
    if (!desde) { alert('Seleccione la unidad de origen.'); return; }
    if (!hasta)  { alert('Seleccione la unidad de destino.'); return; }

    // Factores: cuántos metros equivale 1 unidad
    var factores = { mm: 0.001, cm: 0.01, m: 1, km: 1000 };

    var enMetros   = valor * factores[desde];
    var conversion = enMetros / factores[hasta];

    var nombres = { mm: 'mm', cm: 'cm', m: 'm', km: 'km' };

    var formateado;
    if (conversion !== 0 && (Math.abs(conversion) < 0.0000001 || Math.abs(conversion) >= 1e12)) {
        formateado = conversion.toExponential(4);
    } else {
        formateado = parseFloat(conversion.toFixed(8)).toString();
    }

    result.value = formateado + ' ' + nombres[hasta];
}

// ============================================
// limpiarFormulario: vacía todos los campos
// ============================================
function limpiarFormulario() {
    document.getElementById('input-valor').value    = '';
    document.getElementById('select-desde').value   = '';
    document.getElementById('select-hasta').value   = '';
    document.getElementById('input-resultado').value = '';
    document.getElementById('input-valor').focus();
}

// ============================================
// updateStyles: feedback visual en selects
// ============================================
function updateStyles() {
    ['select-desde', 'select-hasta'].forEach(function(id) {
        var el = document.getElementById(id);
        el.style.borderColor = el.value ? '#e8a047' : '';
    });
}

// ============================================
// calcularIMC: Índice de Masa Corporal (OMS)
// ============================================
function calcularIMC() {
    var peso   = parseFloat(document.getElementById('imc-peso').value);
    var altura = parseFloat(document.getElementById('imc-altura').value);

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        alert('Ingrese valores válidos de peso y estatura.');
        return;
    }

    var imc = peso / (altura * altura);
    var cat;
    if (imc < 18.5)      cat = 'Bajo peso';
    else if (imc < 25)   cat = 'Peso normal';
    else if (imc < 30)   cat = 'Sobrepeso';
    else                 cat = 'Obesidad';

    document.getElementById('imc-valor').textContent = imc.toFixed(2);
    document.getElementById('imc-cat').textContent   = cat;
    document.getElementById('imc-resultado').classList.remove('hidden');
}

// ============================================
// ENTER en input-valor activa calcular
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    var inp = document.getElementById('input-valor');
    if (inp) {
        inp.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') calcularConversion();
        });
    }
});
