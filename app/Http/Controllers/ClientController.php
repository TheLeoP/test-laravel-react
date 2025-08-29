<?php

namespace App\Http\Controllers;

use App\Models\Client;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class ClientController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('clients', ['clientsPaginated' => DB::table('clients')->paginate(25)]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|unique:clients,email|email',
        ]);

        $client = new Client;
        $client->name = $request->name;
        $client->email = $request->email;
        $client->phone = $request->phone;
        $client->save();

        $page = $request->query('page', 1);
        return redirect("clients?page=$page");
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id): RedirectResponse
    {
        $client = Client::query()->find($id);

        $request->validate([
            'name' => 'required',
            'email' => [
                'required',
                'email',
                \Illuminate\Validation\Rule::unique('clients', 'email')->ignore($client->id)
            ]
        ]);

        $client->name = $request->name;
        $client->email = $request->email;
        $client->phone = $request->phone;
        $client->update();

        $page = $request->query('page', 1);
        return redirect("clients?page=$page");
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id): void
    {
        Client::destroy($id);
    }
}
