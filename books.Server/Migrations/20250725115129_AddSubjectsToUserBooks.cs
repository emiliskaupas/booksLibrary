using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace books.Server.Migrations
{
    /// <inheritdoc />
    public partial class AddSubjectsToUserBooks : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Subjects",
                table: "UserBooks",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Subjects",
                table: "UserBooks");
        }
    }
}
