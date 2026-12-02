/**
 * This program is free software; you can redistribute it and/or
 * modify it under the terms of the GNU General Public License
 * as published by the Free Software Foundation; under version 2
 * of the License (non-upgradable).
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program; if not, write to the Free Software
 * Foundation, Inc., 51 Franklin Street, Fifth Floor, Boston, MA  02110-1301, USA.
 *
 * Copyright (c) 2016 (original work) Open Assessment Technologies;
 *
 */
define([
    'jquery',
    'lodash',
    'taoQtiItem/runner/qtiItemRunner',
    'taoQtiItem/portableElementRegistry/ciRegistry',
    'taoQtiItem/portableElementRegistry/provider/localManifestProvider',
    'json!pciSamples/pciCreator/ims/textReaderInteraction/test/data/qti.json'
], function ($, _, qtiItemRunner, ciRegistry, pciTestProvider, itemData){
    'use strict';

    var runner;

    //manually register the pci from its manifest
    pciTestProvider.addManifestPath(
        'textReaderInteraction',
        'pciSamples/pciCreator/ims/textReaderInteraction/imsPciCreator.json');
    ciRegistry.resetProviders();
    ciRegistry.registerProvider(pciTestProvider.getModuleName());

    QUnit.module('Text Reader Interaction');

    QUnit.test('display and play with fenced MathML', function (assert){
        var ready = assert.async();
        var $container = $('#outside-container');
        var fixture = _.cloneDeep(itemData);
        var interaction = _.find(fixture.body.elements, { typeIdentifier: 'textReaderInteraction' });
        var pages = JSON.parse(interaction.properties.pages);

        pages[0].content[0] += '<m:math><m:mfenced id="fenced-math" open="[" close="]" separators=";">' +
            '<m:mfrac><m:mn>1</m:mn><m:mn>2</m:mn></m:mfrac><m:mi>x</m:mi></m:mfenced></m:math>';
        interaction.properties.pages = JSON.stringify(pages);
        assert.equal($container.length, 1, 'the item container exists');

        runner = qtiItemRunner('qti', fixture)
            .on('render', function (){
                var operators = $container.find('#fenced-math mo').map(function () {
                    return this.textContent;
                }).get();

                assert.deepEqual(operators, ['[', ';', ']'], 'the fences and separator are rendered');
                ready();
            })
            .on('error', function (error){
                $('#error-display').html(error);
            })
            .init()
            .render($container);
    });

});

