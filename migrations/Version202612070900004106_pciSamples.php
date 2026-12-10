<?php

declare(strict_types=1);

namespace oat\pciSamples\migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\Exception\IrreversibleMigration;
use oat\pciSamples\scripts\install\RegisterPciTextReaderIMS;
use oat\tao\scripts\tools\migrations\AbstractMigration;

/** phpcs:disable Squiz.Classes.ValidClassName */
final class Version202612070900004106_pciSamples extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Update Text Reader IMS PCI to version 1.3.6 to typeset MathML';
    }

    public function up(Schema $schema): void
    {
        $this->runAction(new RegisterPciTextReaderIMS(), ['1.3.6']);
    }

    public function down(Schema $schema): void
    {
        throw new IrreversibleMigration('Restore and register the previous Text Reader PCI to roll back.');
    }
}
